import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1558 } from '../c15/c1558';
import { Component1559 } from '../c15/c1559';
import { Component1560 } from '../c15/c1560';

interface Item519<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode519 { Compact, Expanded, Hidden }

export interface Component519Props extends BaseProps {
  label?: string;
  initialMode?: Mode519;
  children?: ReactNode;
}

function computeItems519(seed: number, size: number): Item519[] {
  const items: Item519[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 227) % 997 });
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

export function Component519({ id, depth, className, onSelect, label = 'Component 519', initialMode = Mode519.Compact }: Component519Props) {
  const [mode, setMode] = useState<Mode519>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems519(227, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode519.Compact ? Mode519.Expanded : Mode519.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode519.Hidden) return null;

  return (
    <section className={classNames('component-519', className, mode === Mode519.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode519.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1558 id={id + '-1558'} depth={depth + 1} onSelect={onSelect} />
        <Component1559 id={id + '-1559'} depth={depth + 1} onSelect={onSelect} />
        <Component1560 id={id + '-1560'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
