import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1282 } from '../c12/c1282';
import { Component1283 } from '../c12/c1283';
import { Component1284 } from '../c12/c1284';

interface Item427<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode427 { Compact, Expanded, Hidden }

export interface Component427Props extends BaseProps {
  label?: string;
  initialMode?: Mode427;
  children?: ReactNode;
}

function computeItems427(seed: number, size: number): Item427[] {
  const items: Item427[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 484) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component427({ id, depth, className, onSelect, label = 'Component 427', initialMode = Mode427.Compact }: Component427Props) {
  const [mode, setMode] = useState<Mode427>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems427(484, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode427.Compact ? Mode427.Expanded : Mode427.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode427.Hidden) return null;

  return (
    <section className={classNames('component-427', className, mode === Mode427.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode427.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1282 id={id + '-1282'} depth={depth + 1} onSelect={onSelect} />
        <Component1283 id={id + '-1283'} depth={depth + 1} onSelect={onSelect} />
        <Component1284 id={id + '-1284'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
