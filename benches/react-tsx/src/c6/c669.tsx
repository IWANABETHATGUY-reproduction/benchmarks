import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2008 } from '../c20/c2008';
import { Component2009 } from '../c20/c2009';
import { Component2010 } from '../c20/c2010';

interface Item669<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode669 { Compact, Expanded, Hidden }

export interface Component669Props extends BaseProps {
  label?: string;
  initialMode?: Mode669;
  children?: ReactNode;
}

function computeItems669(seed: number, size: number): Item669[] {
  const items: Item669[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 685) % 997 });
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

export function Component669({ id, depth, className, onSelect, label = 'Component 669', initialMode = Mode669.Compact }: Component669Props) {
  const [mode, setMode] = useState<Mode669>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems669(685, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode669.Compact ? Mode669.Expanded : Mode669.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode669.Hidden) return null;

  return (
    <section className={classNames('component-669', className, mode === Mode669.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode669.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2008 id={id + '-2008'} depth={depth + 1} onSelect={onSelect} />
        <Component2009 id={id + '-2009'} depth={depth + 1} onSelect={onSelect} />
        <Component2010 id={id + '-2010'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
