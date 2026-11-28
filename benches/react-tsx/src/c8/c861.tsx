import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2584 } from '../c25/c2584';
import { Component2585 } from '../c25/c2585';
import { Component2586 } from '../c25/c2586';

interface Item861<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode861 { Compact, Expanded, Hidden }

export interface Component861Props extends BaseProps {
  label?: string;
  initialMode?: Mode861;
  children?: ReactNode;
}

function computeItems861(seed: number, size: number): Item861[] {
  const items: Item861[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 556) % 997 });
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

export function Component861({ id, depth, className, onSelect, label = 'Component 861', initialMode = Mode861.Compact }: Component861Props) {
  const [mode, setMode] = useState<Mode861>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems861(556, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode861.Compact ? Mode861.Expanded : Mode861.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode861.Hidden) return null;

  return (
    <section className={classNames('component-861', className, mode === Mode861.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode861.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2584 id={id + '-2584'} depth={depth + 1} onSelect={onSelect} />
        <Component2585 id={id + '-2585'} depth={depth + 1} onSelect={onSelect} />
        <Component2586 id={id + '-2586'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
