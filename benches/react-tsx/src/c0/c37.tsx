import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component112 } from '../c1/c112';
import { Component113 } from '../c1/c113';
import { Component114 } from '../c1/c114';

interface Item37<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode37 { Compact, Expanded, Hidden }

export interface Component37Props extends BaseProps {
  label?: string;
  initialMode?: Mode37;
  children?: ReactNode;
}

function computeItems37(seed: number, size: number): Item37[] {
  const items: Item37[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 757) % 997 });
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

export function Component37({ id, depth, className, onSelect, label = 'Component 37', initialMode = Mode37.Compact }: Component37Props) {
  const [mode, setMode] = useState<Mode37>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems37(757, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode37.Compact ? Mode37.Expanded : Mode37.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode37.Hidden) return null;

  return (
    <section className={classNames('component-37', className, mode === Mode37.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode37.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component112 id={id + '-112'} depth={depth + 1} onSelect={onSelect} />
        <Component113 id={id + '-113'} depth={depth + 1} onSelect={onSelect} />
        <Component114 id={id + '-114'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
