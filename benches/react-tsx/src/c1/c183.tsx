import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component550 } from '../c5/c550';
import { Component551 } from '../c5/c551';
import { Component552 } from '../c5/c552';

interface Item183<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode183 { Compact, Expanded, Hidden }

export interface Component183Props extends BaseProps {
  label?: string;
  initialMode?: Mode183;
  children?: ReactNode;
}

function computeItems183(seed: number, size: number): Item183[] {
  const items: Item183[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 641) % 997 });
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

export function Component183({ id, depth, className, onSelect, label = 'Component 183', initialMode = Mode183.Compact }: Component183Props) {
  const [mode, setMode] = useState<Mode183>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems183(641, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode183.Compact ? Mode183.Expanded : Mode183.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode183.Hidden) return null;

  return (
    <section className={classNames('component-183', className, mode === Mode183.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode183.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component550 id={id + '-550'} depth={depth + 1} onSelect={onSelect} />
        <Component551 id={id + '-551'} depth={depth + 1} onSelect={onSelect} />
        <Component552 id={id + '-552'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
