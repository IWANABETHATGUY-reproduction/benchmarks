import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1672 } from '../c16/c1672';
import { Component1673 } from '../c16/c1673';
import { Component1674 } from '../c16/c1674';

interface Item557<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode557 { Compact, Expanded, Hidden }

export interface Component557Props extends BaseProps {
  label?: string;
  initialMode?: Mode557;
  children?: ReactNode;
}

function computeItems557(seed: number, size: number): Item557[] {
  const items: Item557[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 328) % 997 });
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

export function Component557({ id, depth, className, onSelect, label = 'Component 557', initialMode = Mode557.Compact }: Component557Props) {
  const [mode, setMode] = useState<Mode557>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems557(328, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode557.Compact ? Mode557.Expanded : Mode557.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode557.Hidden) return null;

  return (
    <section className={classNames('component-557', className, mode === Mode557.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode557.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1672 id={id + '-1672'} depth={depth + 1} onSelect={onSelect} />
        <Component1673 id={id + '-1673'} depth={depth + 1} onSelect={onSelect} />
        <Component1674 id={id + '-1674'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
