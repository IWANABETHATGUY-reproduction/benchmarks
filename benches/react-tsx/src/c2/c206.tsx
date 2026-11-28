import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component619 } from '../c6/c619';
import { Component620 } from '../c6/c620';
import { Component621 } from '../c6/c621';

interface Item206<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode206 { Compact, Expanded, Hidden }

export interface Component206Props extends BaseProps {
  label?: string;
  initialMode?: Mode206;
  children?: ReactNode;
}

function computeItems206(seed: number, size: number): Item206[] {
  const items: Item206[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 712) % 997 });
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

export function Component206({ id, depth, className, onSelect, label = 'Component 206', initialMode = Mode206.Compact }: Component206Props) {
  const [mode, setMode] = useState<Mode206>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems206(712, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode206.Compact ? Mode206.Expanded : Mode206.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode206.Hidden) return null;

  return (
    <section className={classNames('component-206', className, mode === Mode206.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode206.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component619 id={id + '-619'} depth={depth + 1} onSelect={onSelect} />
        <Component620 id={id + '-620'} depth={depth + 1} onSelect={onSelect} />
        <Component621 id={id + '-621'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
