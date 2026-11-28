import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1267 } from '../c12/c1267';
import { Component1268 } from '../c12/c1268';
import { Component1269 } from '../c12/c1269';

interface Item422<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode422 { Compact, Expanded, Hidden }

export interface Component422Props extends BaseProps {
  label?: string;
  initialMode?: Mode422;
  children?: ReactNode;
}

function computeItems422(seed: number, size: number): Item422[] {
  const items: Item422[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 624) % 997 });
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

export function Component422({ id, depth, className, onSelect, label = 'Component 422', initialMode = Mode422.Compact }: Component422Props) {
  const [mode, setMode] = useState<Mode422>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems422(624, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode422.Compact ? Mode422.Expanded : Mode422.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode422.Hidden) return null;

  return (
    <section className={classNames('component-422', className, mode === Mode422.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode422.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1267 id={id + '-1267'} depth={depth + 1} onSelect={onSelect} />
        <Component1268 id={id + '-1268'} depth={depth + 1} onSelect={onSelect} />
        <Component1269 id={id + '-1269'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
