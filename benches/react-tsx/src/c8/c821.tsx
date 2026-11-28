import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2464 } from '../c24/c2464';
import { Component2465 } from '../c24/c2465';
import { Component2466 } from '../c24/c2466';

interface Item821<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode821 { Compact, Expanded, Hidden }

export interface Component821Props extends BaseProps {
  label?: string;
  initialMode?: Mode821;
  children?: ReactNode;
}

function computeItems821(seed: number, size: number): Item821[] {
  const items: Item821[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 377) % 997 });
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

export function Component821({ id, depth, className, onSelect, label = 'Component 821', initialMode = Mode821.Compact }: Component821Props) {
  const [mode, setMode] = useState<Mode821>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems821(377, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode821.Compact ? Mode821.Expanded : Mode821.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode821.Hidden) return null;

  return (
    <section className={classNames('component-821', className, mode === Mode821.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode821.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2464 id={id + '-2464'} depth={depth + 1} onSelect={onSelect} />
        <Component2465 id={id + '-2465'} depth={depth + 1} onSelect={onSelect} />
        <Component2466 id={id + '-2466'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
