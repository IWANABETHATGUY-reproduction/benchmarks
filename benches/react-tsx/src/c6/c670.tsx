import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2011 } from '../c20/c2011';
import { Component2012 } from '../c20/c2012';
import { Component2013 } from '../c20/c2013';

interface Item670<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode670 { Compact, Expanded, Hidden }

export interface Component670Props extends BaseProps {
  label?: string;
  initialMode?: Mode670;
  children?: ReactNode;
}

function computeItems670(seed: number, size: number): Item670[] {
  const items: Item670[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 462) % 997 });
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

export function Component670({ id, depth, className, onSelect, label = 'Component 670', initialMode = Mode670.Compact }: Component670Props) {
  const [mode, setMode] = useState<Mode670>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems670(462, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode670.Compact ? Mode670.Expanded : Mode670.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode670.Hidden) return null;

  return (
    <section className={classNames('component-670', className, mode === Mode670.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode670.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2011 id={id + '-2011'} depth={depth + 1} onSelect={onSelect} />
        <Component2012 id={id + '-2012'} depth={depth + 1} onSelect={onSelect} />
        <Component2013 id={id + '-2013'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
