import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1255 } from '../c12/c1255';
import { Component1256 } from '../c12/c1256';
import { Component1257 } from '../c12/c1257';

interface Item418<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode418 { Compact, Expanded, Hidden }

export interface Component418Props extends BaseProps {
  label?: string;
  initialMode?: Mode418;
  children?: ReactNode;
}

function computeItems418(seed: number, size: number): Item418[] {
  const items: Item418[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 860) % 997 });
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

export function Component418({ id, depth, className, onSelect, label = 'Component 418', initialMode = Mode418.Compact }: Component418Props) {
  const [mode, setMode] = useState<Mode418>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems418(860, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode418.Compact ? Mode418.Expanded : Mode418.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode418.Hidden) return null;

  return (
    <section className={classNames('component-418', className, mode === Mode418.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode418.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1255 id={id + '-1255'} depth={depth + 1} onSelect={onSelect} />
        <Component1256 id={id + '-1256'} depth={depth + 1} onSelect={onSelect} />
        <Component1257 id={id + '-1257'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
