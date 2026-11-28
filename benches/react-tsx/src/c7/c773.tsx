import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2320 } from '../c23/c2320';
import { Component2321 } from '../c23/c2321';
import { Component2322 } from '../c23/c2322';

interface Item773<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode773 { Compact, Expanded, Hidden }

export interface Component773Props extends BaseProps {
  label?: string;
  initialMode?: Mode773;
  children?: ReactNode;
}

function computeItems773(seed: number, size: number): Item773[] {
  const items: Item773[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 655) % 997 });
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

export function Component773({ id, depth, className, onSelect, label = 'Component 773', initialMode = Mode773.Compact }: Component773Props) {
  const [mode, setMode] = useState<Mode773>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems773(655, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode773.Compact ? Mode773.Expanded : Mode773.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode773.Hidden) return null;

  return (
    <section className={classNames('component-773', className, mode === Mode773.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode773.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2320 id={id + '-2320'} depth={depth + 1} onSelect={onSelect} />
        <Component2321 id={id + '-2321'} depth={depth + 1} onSelect={onSelect} />
        <Component2322 id={id + '-2322'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
