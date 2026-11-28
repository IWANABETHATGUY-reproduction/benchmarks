import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1474 } from '../c14/c1474';
import { Component1475 } from '../c14/c1475';
import { Component1476 } from '../c14/c1476';

interface Item491<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode491 { Compact, Expanded, Hidden }

export interface Component491Props extends BaseProps {
  label?: string;
  initialMode?: Mode491;
  children?: ReactNode;
}

function computeItems491(seed: number, size: number): Item491[] {
  const items: Item491[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 583) % 997 });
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

export function Component491({ id, depth, className, onSelect, label = 'Component 491', initialMode = Mode491.Compact }: Component491Props) {
  const [mode, setMode] = useState<Mode491>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems491(583, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode491.Compact ? Mode491.Expanded : Mode491.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode491.Hidden) return null;

  return (
    <section className={classNames('component-491', className, mode === Mode491.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode491.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1474 id={id + '-1474'} depth={depth + 1} onSelect={onSelect} />
        <Component1475 id={id + '-1475'} depth={depth + 1} onSelect={onSelect} />
        <Component1476 id={id + '-1476'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
