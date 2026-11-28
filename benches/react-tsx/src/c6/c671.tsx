import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2014 } from '../c20/c2014';
import { Component2015 } from '../c20/c2015';
import { Component2016 } from '../c20/c2016';

interface Item671<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode671 { Compact, Expanded, Hidden }

export interface Component671Props extends BaseProps {
  label?: string;
  initialMode?: Mode671;
  children?: ReactNode;
}

function computeItems671(seed: number, size: number): Item671[] {
  const items: Item671[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 962) % 997 });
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

export function Component671({ id, depth, className, onSelect, label = 'Component 671', initialMode = Mode671.Compact }: Component671Props) {
  const [mode, setMode] = useState<Mode671>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems671(962, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode671.Compact ? Mode671.Expanded : Mode671.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode671.Hidden) return null;

  return (
    <section className={classNames('component-671', className, mode === Mode671.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode671.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2014 id={id + '-2014'} depth={depth + 1} onSelect={onSelect} />
        <Component2015 id={id + '-2015'} depth={depth + 1} onSelect={onSelect} />
        <Component2016 id={id + '-2016'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
